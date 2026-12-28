import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "トリトドン にしのうみ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "カラナクシ にしのうみ" },
	level: 50,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "どろんこばくだん" },
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。選んだポケモン以外の相手のポケモン全員にも、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "いかりのうみ" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている自分のベンチポケモンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678132,
				tcgplayer: 607186,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678132,
				tcgplayer: 607186,
			},
		},
	],
	rarity: "Rare",
	dexId: [423],
}

export default card
