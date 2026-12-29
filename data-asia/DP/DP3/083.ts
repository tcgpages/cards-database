import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "フライゴン" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "きょうれつな ハネの はばたきで すなあらしを おこす。 さばくのせいれい と よばれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ビブラーバ" },
	level: 60,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "いやなはおと" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、ポケモンチェックのたび、相手の闘ポケモン以外のバトルポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "サンドソニック" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "この番に、手札から闘エネルギーを出して、自分につけていたなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698856,
				tcgplayer: 605914,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698856,
				tcgplayer: 605914,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [330],
}

export default card
