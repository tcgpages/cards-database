import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ミルホッグ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "体内の 発光物質で 目玉や 体を 光らせ 襲ってきた 敵を ひるませる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミネズミ" },

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "じこあんじ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「じこあんじ」のダメージは「+30」される。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568498,
				tcgplayer: 601636,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568498,
				tcgplayer: 601636,
			},
		},
	],
	rarity: "Common",
	dexId: [505],
}

export default card
