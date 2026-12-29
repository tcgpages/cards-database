import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "かがやくカメックス",
		'zh-tw': "光輝水箭龜"
	},

	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: {
		ja: "体が 重たく のしかかって 相手を 気絶させる。 ピンチの ときは 殻に 隠れる。",
		'zh-tw': "會用重量驚人的身體壓住對手使其昏厥。遇到危險時會躲進殼裡。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ポンプショット",
			'zh-tw': "水泵射擊"
		},

		effect: {
			ja: "自分の番に、自分の手札から水エネルギーを1枚トラッシュするなら、1回使える。相手のベンチポケモン1匹に、ダメカンを2個のせる。",
			'zh-tw': "在自己的回合，若從自己的手牌將1張【水】能量卡丟棄，則可使用1次。在對手的1隻備戰寶可夢身上放置2個傷害指示物。"
		}
	}],

	attacks: [{
		name: {
			ja: "げきりゅうほう",
			'zh-tw': "激流炮"
		},

		effect: {
			ja: "次の自分の番、このポケモンは「げきりゅうほう」が使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用「激流炮」。"
		},

		damage: 170,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576724 },
			languages: ["ja"],
		},
	],
	rarity: "Radiant Rare",
	dexId: [9]
}

export default card