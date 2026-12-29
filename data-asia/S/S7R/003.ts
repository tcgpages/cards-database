import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ワタッコ",
		'zh-tw': "毽子棉"
	},

	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: {
		ja: "どんな 風に あおられても 綿毛を 自在に 操って 世界の 好きなところへ 行ける。",
		'zh-tw': "不管迎上什麼樣的風，都能隨心所欲地操縱絨毛，前往世界上自己喜歡的地方。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "わたげれんだ",
			'zh-tw': "棉絮連打"
		},

		effect: {
			ja: "このポケモンは、ワザを2回連続で使える。（1回目のワザで相手のバトルポケモンがきぜつしたなら、次のポケモンがバトル場に出たあと、2回目のワザを使う。）",
			'zh-tw': "這隻寶可夢可使用招式2次。（若對手的戰鬥寶可夢因第1次的招式而【氣絕】了，則在下一隻寶可夢放置於戰鬥場後，使用第2次的招式。）"
		}
	}],

	attacks: [{
		name: {
			ja: "かいてんアタック",
			'zh-tw': "迴轉攻擊"
		},

		damage: 60,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "E",
	evolveFrom: { ja: "ポポッコ" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569415 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [189]
}

export default card