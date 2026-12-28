import { Card } from "../../../interfaces"
import Set from "../XYC"

const card: Card = {
	set: Set,
	name: { ja: "シュシュプ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Fairy"],

	description: { ja: "かいだ 者を うっとりさせる 香りを 体から 漂わせる。 食べた もので 香りが 変わる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あまいかおり" },
			cost: ["Fairy"],
			effect: { ja: "自分のポケモンを1匹選び、HPを「20」回復する。" },
		},
		{
			name: { ja: "はねまわる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563921,
				tcgplayer: 605141,
			},
		},
	],
	rarity: "None",
	dexId: [682],
}

export default card
