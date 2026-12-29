import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ブラックキュレムEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "りゅうのキバ" },
			damage: 60,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "フリーズボルト" },
			damage: 150,
			cost: ["Water", "Lightning", "Lightning", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568712,
				tcgplayer: 601574,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568712,
				tcgplayer: 601574,
			},
		},
	],
	rarity: "Rare",
	dexId: [646],
}

export default card
