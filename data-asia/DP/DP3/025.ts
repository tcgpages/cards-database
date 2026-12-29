import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "エンテイ" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "エンテイが ほえると せかいの どこかの かざんが ふんかすると いわれている。" },
	stage: "Basic",
	level: 43,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "もえるけなみ" },
			effect: { ja: "このポケモンのワザによるダメージで、相手のポケモンを1匹きぜつさせるたび、相手の山札のカードを上から3枚トラッシュ。" },
		},
	],

	attacks: [
		{
			name: { ja: "ほのおのおたけび" },
			damage: 60,
			cost: ["Fire", "Fire", "Fire"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。コインを1回投げウラなら、自分の炎エネルギーを2枚トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698793,
				tcgplayer: 605911,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698793,
				tcgplayer: 605911,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [244],
}

export default card
