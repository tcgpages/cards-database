import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "トゲデマル",
		'zh-tw': "托戈德瑪爾"
	},

	illustrator: "Sekio",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: {
		ja: "ピンチになると 体を 丸めて 背中の とげとげを 逆立てると でたらめに 電撃を 撃ちまくる。",
		'zh-tw': "在危急時刻會把身體捲成一團、倒豎起背上的尖刺， 不分青紅皂白地發出電擊。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "まるくなる",
			'zh-tw': "變圓"
		},

		effect: {
			ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。",
			'zh-tw': "擲1次硬幣若為正面，則在下個對手的回合，這隻寶可夢不會受到招式的傷害。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ころがりタックル",
			'zh-tw': "滾動衝撞"
		},

		damage: 50,
		cost: ["Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721141,
				tcgplayer: 588935,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [777]
}

export default card