import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "マルヤクデ",
		'zh-tw': "焚焰蚣"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "オーバーヒーター",
			'zh-tw': "超頻點火"
		},

		effect: {
			ja: "このポケモンがいるかぎり、相手のやけどのポケモンは、ポケモンチェックのときに投げるコインがオモテでも、やけどは回復しない。",
			'zh-tw': "只要這隻寶可夢在場上，對手的【灼傷】的寶可夢，就算在寶可夢檢查時擲的硬幣為正面，【灼傷】也不會恢復。"
		}
	}],

	attacks: [{
		name: {
			ja: "バーストインフェルノ",
			'zh-tw': "爆破地獄"
		},

		effect: {
			ja: "相手のバトルポケモンをやけどにする。",
			'zh-tw': "將對手的戰鬥寶可夢【灼傷】。"
		},

		damage: 130,
		cost: ["Fire", "Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "攻撃的な 性質。 焼けた 体も 危険だが 大きな キバも 鋭いぞ。" },
	evolveFrom: { ja: "ヤクデ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587785,
				tcgplayer: 595607,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [851]
}

export default card