import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ヨノワールLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 140,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ヨノワール" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "エクトプラズマ" },
			effect: {
				ja: "このポケモンがバトル場にいて、相手のワザのダメージでこのポケモンの残りHPがなくなったとき、1回使える。このポケモンがきぜつしても、このカード1枚だけはトラッシュせず、「スタジアム」としてバトル場の横に出す（すでに場に出ていた「スタジアム」はトラッシュ）。このカードが「スタジアム」として場に出ているなら、「ポケモンチェックのたび、相手のポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。」という効果を持ち、トラッシュされたとき、このカードを自分の手札にもどす。",
			},
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690601,
				tcgplayer: 608142,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 690601 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [477],
}

export default card
