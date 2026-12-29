import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ユキカブリ" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "雪深い 山に暮らす。 雪に 脚を 突き刺して 水分と 冷気を 吸収 するぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481734,
				tcgplayer: 594913,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [459],
}

export default card
