import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "カプ・コケコ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "雷を 操る メレメレの 守り神。 好奇心旺盛で 時折 人前に 現れる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひきつける" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を2枚引く。" },
		},
		{
			name: { ja: "ライトニングボール" },
			damage: 110,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568737 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [785],
}

export default card
