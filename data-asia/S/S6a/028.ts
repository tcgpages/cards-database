import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ビリリダマ",
		'zh-tw': "霹靂電球"
	},

	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: {
		ja: "発電所などに 現れる。 モンスターボールと 間違えて 触って しびれる 人が 多い。",
		'zh-tw': "會出現在發電廠等地方。很多人會把牠錯當成精靈球去觸碰而被電麻。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "いっぱつボム",
			'zh-tw': "單爆炸彈"
		},

		effect: {
			ja: "コインを1回投げウラなら、このワザは失敗。",
			'zh-tw': "擲1次硬幣若為反面，則這個招式失敗。"
		},

		damage: 30,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570491 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [100]
}

export default card