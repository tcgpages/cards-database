import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ケッキングV",
		'zh-tw': "請假王V"
	},

	illustrator: "Saki Hayashiro",
	category: "Pokemon",
	hp: 230,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "V",

	abilities: [{
		type: "Ability",

		name: {
			ja: "なまけぐせ",
			'zh-tw': "習懶成癖"
		},

		effect: {
			ja: "自分のサイドの残り枚数が6枚・4枚・2枚なら、このポケモンはワザが使えない。",
			'zh-tw': "若自己剩餘獎賞卡的張數為6張・4張・2張，則這隻寶可夢無法使用招式。"
		}
	}],

	attacks: [{
		name: {
			ja: "ヘビーインパクト",
			'zh-tw': "重磅衝擊"
		},

		damage: 260,
		cost: ["Colorless", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576729 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare V",
	dexId: [289]
}

export default card