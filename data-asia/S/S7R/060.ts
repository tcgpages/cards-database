import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴムのグローブ",
		'zh-tw': "橡膠手套"
	},

	illustrator: "Toyste Beach",
	category: "Trainer",

	effect: {
		ja: "このカードをつけているポケモンが使うワザの、相手のバトル場の雷ポケモンへのダメージは「+30」される。",
		'zh-tw': "附有這張卡的寶可夢使用的招式，對對手的戰鬥場的【雷】寶可夢造成的傷害「+30」點。"
	},

	trainerType: "Tool",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569472 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card