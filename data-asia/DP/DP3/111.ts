import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ヤミカラス" },
	illustrator: "Yusuke Ohmura",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "だましうち" },
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンの弱点・抵抗力・すべての効果に関係なく、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698894,
				tcgplayer: 605943,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698894,
				tcgplayer: 605943,
			},
		},
	],
	rarity: "Common",
	dexId: [198],
}

export default card
