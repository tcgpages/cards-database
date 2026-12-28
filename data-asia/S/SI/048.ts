import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キュウコン",
		'zh-tw': "九尾"
	},

	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "きゅうびのうらみち",
			'zh-tw': "九尾狐小徑"
		},

		effect: {
			ja: "このポケモンがいるかぎり、炎エネルギーがついている自分のポケモン全員のにげるためのエネルギーは、2個ぶん少なくなる。",
			'zh-tw': "只要這隻寶可夢在場上，自己的所有身上附有【火】能量的寶可夢【撤退】所需的能量減少2個。"
		}
	}],

	attacks: [{
		name: {
			ja: "ほのおのしっぽ",
			'zh-tw': "火之尾"
		},

		damage: 60,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "頭が良くて 執念深い。 ふざけて しっぽを つかむと １０００年 たたられるという。" },
	evolveFrom: { ja: "ロコン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587758,
				tcgplayer: 595576,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [38]
}

export default card