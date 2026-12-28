import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガG LV.X" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ディアルガG" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ときのけっしょう" },
			effect: { ja: "おたがいのポケモン全員（SPポケモンはのぞく）のポケボディーは、すべてはたらかない。" },
		},
	],

	attacks: [
		{
			name: { ja: "リムーブロスト" },
			damage: 80,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数ぶんのエネルギーを、相手からはがしてロストゾーンにおく。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678660 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678660 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [483],
	suffix: "SP",
}

export default card
