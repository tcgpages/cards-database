import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "キバゴ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Dragon"],

	description: { ja: "大きな キバは まだ もろく 折れたりするが 生え変わるごとに 硬く 丈夫に なっていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つうじあう" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、「サポート」の「アイリス」を1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ドラゴンクロー" },
			damage: 20,
			cost: ["Fighting", "Metal"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567567,
				tcgplayer: 602708,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567567,
				tcgplayer: 602708,
			},
		},
	],
	rarity: "Common",
	dexId: [610],
}

export default card
