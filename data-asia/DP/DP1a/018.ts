import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "マスキッパ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "あまい においの だえきで えものを おびきよせ おおあごで がぶり。 1にち かけて えものを たべる。" },
	stage: "Basic",
	level: 32,

	attacks: [
		{
			name: { ja: "まるのみ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手の残りHPが、自分の残りHPより少ないなら、このワザのダメージは「60」になる。" },
		},
		{
			name: { ja: "しぼりとる" },
			damage: 20,
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにし、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [455],
}

export default card
