import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "フラージェス",
		'zh-tw': "花潔夫人"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: {
		ja: "数百年の 寿命を持つ。 庭園を 守り続けることに その 一生を ささげるという。",
		'zh-tw': "擁有數百年的壽命。據說牠終其一生都會不斷守護著庭園。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "れんげきコネクション",
			'zh-tw': "連擊連接"
		},

		effect: {
			ja: "自分の番に何回でも使える。自分の場のポケモンについているエネルギーを1個選び、自分の別の「れんげき」のポケモンにつけ替える。",
			'zh-tw': "在自己的回合時，可不限次數使用。選擇1個自己的場上寶可夢身上附加的能量，改附於自己的其他「連擊」寶可夢身上。"
		}
	}],

	attacks: [{
		name: {
			ja: "ワンダーシャイン",
			'zh-tw': "奇跡閃耀"
		},

		effect: {
			ja: "相手のバトルポケモンをこんらんにする。",
			'zh-tw': "將對手的戰鬥寶可夢【混亂】。"
		},

		damage: 110,
		cost: ["Psychic", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "フラエッテ" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570502 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [671]
}

export default card