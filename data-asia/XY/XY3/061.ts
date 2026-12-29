import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ドラピオン" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "自慢の パワーで 相手を ばらばらに できるのに さらに 猛毒で とどめを 刺すのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "スコルピ" },

	attacks: [
		{
			name: { ja: "ベノムショック" },
			damage: "20+",
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンがどくなら、40ダメージを追加。" },
		},
		{
			name: { ja: "どくのキバ" },
			damage: 80,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564116,
				tcgplayer: 603457,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564116 },
		},
	],
	rarity: "Uncommon",
	dexId: [452],
}

export default card
