import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "バイバニラ" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "大量の 水を 飲みこんで 体の中で 雪雲に 変える。 怒ると 猛吹雪を まきおこす。" },
	stage: "Stage2",
	evolveFrom: { ja: "バニリッチ" },

	attacks: [
		{
			name: { ja: "ゾクゾクブレス" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "次の自分の番の終わりまで、おたがいのプレイヤーは、手札からサポートを出して使えずスタジアムも出せない。" },
		},
		{
			name: { ja: "ディープフローズン" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。ウラなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563338,
				tcgplayer: 604053,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563338 },
		},
	],
	rarity: "Uncommon",
	dexId: [584],
}

export default card
