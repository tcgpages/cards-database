import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "チョロネコ",
		'zh-tw': "扒手貓"
	},

	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ふいをつく",
			'zh-tw': "偷襲"
		},

		effect: {
			ja: "コインを1回投げウラなら、このワザは失敗。",
			'zh-tw': "擲1次硬幣若為反面，則這個招式失敗。"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	description: { ja: "困った 姿を 見るために ひとの ものを 盗みだす。 クスネとは ライバルなのだ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587981,
				tcgplayer: 595843,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595844 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [509]
}

export default card