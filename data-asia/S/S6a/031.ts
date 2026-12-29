import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ロトム",
		'zh-tw': "洛托姆"
	},

	illustrator: "Sekio",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: {
		ja: "プラズマで できた 体で いろんな 機械に 潜りこむ。 驚かせるのが 大好きだ。",
		'zh-tw': "會用等離子構成的身體潛入各式各樣的機器裡。最喜歡惡作劇嚇人。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "びっくりショート",
			'zh-tw': "驚嚇短路"
		},

		effect: {
			ja: "相手の場のポケモンについている「ポケモンのどうぐ」を、すべてトラッシュする。",
			'zh-tw': "將對手的場上寶可夢身上附加的「寶可夢道具」全部丟棄。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "バチバチ",
			'zh-tw': "劈哩啪啦"
		},

		damage: 30,
		cost: ["Lightning"]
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
			thirdParty: { tcgplayer: 570494 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [479]
}

export default card