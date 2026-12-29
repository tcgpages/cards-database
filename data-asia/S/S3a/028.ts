import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "デデンネ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "上の ヒゲは 辺りを 探る センサーで 下に 生えた ヒゲは 電気を 放つ 器官 なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しっぽでまどわす" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571928 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [702],
}

export default card
