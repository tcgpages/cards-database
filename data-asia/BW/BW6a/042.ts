import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "レパルダス" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "美しい スタイルは 全身の 発達した 筋肉の おかげ。 音もたてずに 夜を 駆けぬける。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョロネコ" },

	attacks: [
		{
			name: { ja: "しっぽでまどわす" },
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ねこのて" },
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のベンチポケモンが持っているワザを1つ選び、このワザとして使う。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568698,
				tcgplayer: 601582,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568698,
				tcgplayer: 601582,
			},
		},
	],
	rarity: "Rare",
	dexId: [510],
}

export default card
