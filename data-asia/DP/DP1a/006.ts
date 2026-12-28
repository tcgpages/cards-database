import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ドクケイル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "やこうせいの ポケモン。あかりに さそわれた ドクケイルが がいろじゅの はを くいちらかす。" },
	stage: "Stage2",
	evolveFrom: { ja: "カラサリス" },
	level: 34,

	attacks: [
		{
			name: { ja: "しびれごな" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "どくどくりんぷん" },
			damage: 50,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。ポケモンチェックのとき、このどくでのせるダメージカウンターの数は2個になる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [269],
}

export default card
