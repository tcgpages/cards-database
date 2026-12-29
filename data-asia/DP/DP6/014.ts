import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ポニータ" },
	level: 43,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "もえるたてがみ" },
			effect: { ja: "このポケモンが、バトル場で相手のワザのダメージを受けたとき（このポケモンのHPがなくなっても）、そのワザを使ったポケモンをやけどにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "うしろげり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "とびだすほのお" },
			cost: ["Fire", "Fire"],
			effect: { ja: "自分の炎エネルギーを2個トラッシュし、相手のポケモン1匹に、60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690573,
				tcgplayer: 608206,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690573,
				tcgplayer: 608206,
			},
		},
	],
	rarity: "Rare",
	dexId: [78],
}

export default card
