import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ムクバード" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "もりや そうげんに せいそく。グループが でくわすと なわばりを かけた あらそいが はじまる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムックル" },
	level: "23",

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "ドリルくちばし" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690711,
				tcgplayer: 609381,
			},
		},
	],
	rarity: "None",
	dexId: [397],
}

export default card
