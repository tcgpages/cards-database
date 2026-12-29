import { Card } from "../../../interfaces"
import Set from "../SVEL"

const card: Card = {
	set: Set,

	name: {
		ja: "ラウドボーンex",
		'zh-tw': "骨紋巨聲鱷ex"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Metal"],
	stage: "Stage2",
	suffix: "EX",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ばくねつソング",
			'zh-tw': "爆熱高歌"
		},

		effect: {
			ja: "自分の番に、自分の手札から「基本炎エネルギー」を1枚トラッシュするなら、1回使える。この番、自分のポケモンが使うワザの、相手のバトルポケモンへのダメージは「+60」される。",
			'zh-tw': "在自己的回合，若從自己的手牌將1張「基本【火】能量」卡丟棄，則可使用1次。在這個回合，自己的寶可夢使用的招式，對對手的戰鬥寶可夢造成的傷害「+60」點。"
		}
	}],

	attacks: [{
		name: {
			ja: "ラスターバーン",
			'zh-tw': "潔淨灼燒"
		},

		effect: {
			ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果を計算しない。",
			'zh-tw': "這個招式的傷害不計算對手的戰鬥寶可夢身上的附加效果。"
		},

		damage: 160,
		cost: ["Fire", "Fire"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "G",
	evolveFrom: { ja: "アチゲータ" },
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 734205,
				tcgplayer: 588985,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [911]
}

export default card