import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "晴れた日 綿雲に まぎれながら 大空を 自由に 飛び回り 美しい ソプラノで 歌う。" },
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	attacks: [
		{
			name: { ja: "こだまのうた" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、おたがいのベンチポケモンの数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "くろいひとみ" },
			damage: 30,
			cost: ["Water", "Metal"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563653,
				tcgplayer: 603806,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563653,
				tcgplayer: 603806,
			},
		},
	],
	rarity: "Common",
	dexId: [334],
}

export default card
