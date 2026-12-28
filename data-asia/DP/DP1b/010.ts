import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ロズレイド" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "あまい かおりで おびきよせて りょううでの はなたばの なかに ある トゲの ムチで しとめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロゼリア" },
	level: 33,

	attacks: [
		{
			name: { ja: "どくばり" },
			damage: 30,
			cost: ["Grass", "Grass"],
			effect: { ja: "相手をどくにする。" },
		},
		{
			name: { ja: "とげのムチ" },
			damage: 50,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "自分の進化前に「スボミー」のカードがあるなら、相手のベンチポケモン1匹にも、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [407],
}

export default card
