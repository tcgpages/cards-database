import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "スリーパー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "ふりこを めのまえで ゆらされると たったいま めざめたばかりの ひとも ３びょうごには ねむってしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "スリープ" },
	level: 28,

	attacks: [
		{
			name: { ja: "ドリームキャッチャー" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手がねむりなら、自分のダメージカウンターをすべてとり、相手にのせる。相手がねむりでないなら、このワザは失敗。" },
		},
		{
			name: { ja: "さいみんはどう" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698690,
				tcgplayer: 606766,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698690,
				tcgplayer: 606766,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [97],
}

export default card
