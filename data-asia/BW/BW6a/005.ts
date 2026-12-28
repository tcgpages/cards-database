import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ヘラクロス" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "どんなに 重い 相手でも 自慢の ツノを 使い 地面ごと 遠くまで 放り投げてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つのでつく" },
			damage: 20,
			cost: ["Grass"],
		},
		{
			name: { ja: "ギガホーン" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568541,
				tcgplayer: 601558,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568541,
				tcgplayer: 601558,
			},
		},
	],
	rarity: "Common",
	dexId: [214],
}

export default card
