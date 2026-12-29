import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "カメックス",
		'zh-tw': "水箭龜"
	},

	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 170,
	types: ["Water"],

	description: {
		ja: "体が 重たく のしかかって 相手を 気絶させる。 ピンチの ときは 殻に 隠れる。",
		'zh-tw': "會用重量驚人的身體壓住對手使其昏厥。遇到危險時會躲進殼裡。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "かつりょくせん",
			'zh-tw': "活力泉"
		},

		effect: {
			ja: "自分の番に1回使えて、使ったなら、自分の番は終わる。自分の山札からエネルギーを6枚まで選び、自分のポケモンに好きなようにつける。そして山札を切る。",
			'zh-tw': "在自己的回合時可使用1次，若使用，則自己的回合結束。從自己的牌庫選擇最多6張能量卡，以任意方式附於自己的寶可夢身上。並且重洗牌庫。"
		}
	}],

	attacks: [{
		name: {
			ja: "ハイドロポンプ",
			'zh-tw': "水炮"
		},

		effect: {
			ja: "このポケモンについている水エネルギーの数×30ダメージ追加。",
			'zh-tw': "增加這隻寶可夢身上附加的【水】能量的數量×30點傷害。"
		},

		damage: "90+",
		cost: ["Colorless", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	evolveFrom: { ja: "カメール" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576670 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [9]
}

export default card