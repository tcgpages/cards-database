import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "トゲピー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "ねている トゲピーを うまく たたせることが できれば しあわせに なれるとの いいつたえがある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おねだり" },
			cost: ["Colorless"],
			effect: {
				ja: "相手に「カードを引いてもいいか」をたずね、相手は「はい」か「いいえ」で答える。「はい」なら、自分の山札からカードを2枚引く。「いいえ」なら、相手のバトルポケモンに20ダメージ。",
			},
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
				cardmarket: 669061,
				tcgplayer: 608853,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669061 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669061 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669061 },
		},
	],
	rarity: "Common",
	dexId: [175],
}

export default card
