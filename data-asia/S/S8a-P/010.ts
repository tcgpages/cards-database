import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "ひかるコイキング" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "力のないなさけないポケモン。たまに高く飛びはねても、2メートルを越すのがやっとだ。" },
	stage: "Basic",
	level: "11",

	attacks: [
		{
			name: { ja: "きんいろのうろこ" },
			cost: ["Water"],
			effect: { ja: "おたがいのプレイヤーは、のぞむなら、それぞれの山札からカードを最大2枚まで引いて、手札に加えてよい。" },
		},
		{
			name: { ja: "りゅうのきずな" },
			cost: ["Psychic"],
			effect: {
				ja: "自分の山札から「ギャラドス」「わるいギャラドス」「ひかるギャラドス」のうち、1枚を選び出し、相手プレイヤーに見せてから、手札に加える。その後、その山札をよく切る。",
			},
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594622 },
		},
	],
	rarity: "Classic Collection",
	dexId: [129],
}

export default card
