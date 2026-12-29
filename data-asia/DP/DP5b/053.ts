import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ペルシアン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "きぐらいが たかい ポケモン。 マニアの あいだでは ひたいの ほうせきの サイズが わだいになる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャース" },
	level: 32,

	attacks: [
		{
			name: { ja: "だましうち" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンの弱点・抵抗力・すべての効果に関係なく、30ダメージ。" },
		},
		{
			name: { ja: "ツメをだす" },
			damage: "40+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698408,
				tcgplayer: 606990,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698408,
				tcgplayer: 606990,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [53],
}

export default card
