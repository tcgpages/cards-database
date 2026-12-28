import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "マメパト",
		'zh-tw': "豆豆鴿"
	},

	illustrator: "N-DESIGN Inc.",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: {
		ja: "人の住む 場所に 現れる。 エサを まくと 何百匹でも 集まってくるので 注意だぞ。",
		'zh-tw': "會出現在人類生活的地方。一旦撒出飼料就會有好幾百隻豆豆鴿聚集而來，千萬要小心。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "なきごえ",
			'zh-tw': "叫聲"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-20」される。",
			'zh-tw': "在下個對手的回合，受到這個招式的寶可夢使用招式的傷害「-20」點。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "はばたく",
			'zh-tw': "羽擊"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576717 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [519]
}

export default card