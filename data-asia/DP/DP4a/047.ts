import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "せかいで はじめて じんこうてきに つくりだされた ポケモン。 でんしくうかんを いどうできる。" },
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "けいさん" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札のカードを上から3枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
		{
			name: { ja: "かくばる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698707,
				tcgplayer: 606781,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698707,
				tcgplayer: 606781,
			},
		},
	],
	rarity: "Common",
	dexId: [137],
}

export default card
