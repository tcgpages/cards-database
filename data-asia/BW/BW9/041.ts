import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "４本の 力強い 腕は 目にも 止まらぬ 速さで パンチや チョップを たたき込む。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たんれんのあかし" },
			effect: { ja: "このポケモンがいるかぎり、自分の闘ポケモン全員が使うワザのダメージは、抵抗力の計算をしない。" },
		},
	],

	attacks: [
		{
			name: { ja: "インファイト" },
			damage: 120,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、次の相手の番、このポケモンが受けるワザのダメージは「+30」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 567553 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 567553 },
		},
	],
	rarity: "Rare",
	dexId: [68],
}

export default card
