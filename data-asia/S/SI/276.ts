import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ペンドラー",
		'zh-tw': "蜈蚣王"
	},

	illustrator: "Megumi Higuchi",
	category: "Pokemon",
	hp: 160,
	types: ["Darkness"],
	stage: "Stage2",

	attacks: [{
		name: {
			ja: "どくばり",
			'zh-tw': "毒針"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】。"
		},

		damage: 50,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "ベノムショック",
			'zh-tw': "毒液衝擊"
		},

		effect: {
			ja: "相手のバトルポケモンがどくなら、120ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢【中毒】，則增加120點傷害。"
		},

		damage: "100+",
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "素早い 動きで 敵を 追いつめ 頭の ツノで 攻撃する。 とどめを 刺すまで 容赦しない。" },
	evolveFrom: { ja: "ホイーガ" },
	variants: [
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 587986,
				tcgplayer: 595853,
			},
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [545]
}

export default card