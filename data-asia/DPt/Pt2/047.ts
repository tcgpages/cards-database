import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ニドキング" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ニドリーノ" },
	level: 59,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "なわばりいしき" },
			effect: {
				ja: "自分のバトルポケモンが、相手のワザのダメージを受けたとき、そのワザを使ったポケモンにダメージカウンターを2個のせる。自分の場で複数の「なわばりいしき」がはたらいていても、のせるダメージカウンターは2個。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ぶんなげる" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンがいるなら、このワザのダメージは「30」になる。その場合、相手のベンチポケモン1匹にも、30ダメージ。" },
		},
		{
			name: { ja: "ギガホーン" },
			damage: 100,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678127,
				tcgplayer: 607193,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678127 },
		},
	],
	rarity: "Rare",
	dexId: [34],
}

export default card
