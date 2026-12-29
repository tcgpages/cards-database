import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ストリンダー",
		'zh-tw': "顫弦蠑螈"
	},

	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "パンクショック",
			'zh-tw': "龐克衝擊"
		},

		effect: {
			ja: "のぞむなら、相手のバトルポケモンをマヒにする。その場合、このポケモンにも70ダメージ。",
			'zh-tw': "若希望，將對手的戰鬥寶可夢【麻痺】。這個情況下，這隻寶可夢也受到70點傷害。"
		},

		damage: 70,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "ケンカ腰で 気が 短い。 よどんだ 水を がぶ飲みして 水中の 毒素を 取りこむ。" },
	evolveFrom: { ja: "エレズン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587868,
				tcgplayer: 595712,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595713 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [849]
}

export default card