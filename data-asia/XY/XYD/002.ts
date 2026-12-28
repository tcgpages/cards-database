import { Card } from "../../../interfaces"
import Set from "../XYD"

const card: Card = {
	set: Set,
	name: { ja: "ラクライ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "静電気を 体毛に たくわえて 放電する。 嵐が 近づくと 全身から 火花を 散らす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563702,
				tcgplayer: 605190,
			},
		},
	],
	rarity: "None",
	dexId: [309],
}

export default card
