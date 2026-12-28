import { Card } from "../../../interfaces"
import Set from "../S7R"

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

	description: {
		ja: "ケンカ腰で 気が 短い。 よどんだ 水を がぶ飲みして 水中の 毒素を 取りこむ。",
		'zh-tw': "氣勢洶洶的急性子。會大口喝下混濁的水，吸收其中所含的毒素。"
	},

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
	evolveFrom: { ja: "エレズン" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569444 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [849]
}

export default card