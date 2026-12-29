import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "サザンドラ" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 150,
	types: ["Dragon"],

	description: { ja: "動く ものに 反応して 襲いかかり ３つの 頭で 食らいつくす 恐ろしい ポケモン。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジヘッド" },

	attacks: [
		{
			name: { ja: "れいこくなキバ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-40」される。" },
		},
		{
			name: { ja: "ダークバーン" },
			damage: "50×",
			cost: ["Psychic", "Darkness", "Colorless"],
			effect: { ja: "自分の場のポケモンについている悪エネルギーを好きなだけトラッシュし、トラッシュした悪エネルギーの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562601,
				tcgplayer: 603286,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562601 },
		},
	],
	rarity: "Rare",
	dexId: [635],
}

export default card
