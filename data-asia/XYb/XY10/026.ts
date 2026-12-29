import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "マタドガス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "ごくまれに 突然変異で 双子の 小さい ドガースが 連結したまま 出ることがある。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドガース" },

	attacks: [
		{
			name: { ja: "ふうせんバクダン" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×2枚ぶん、相手の山札を上からトラッシュする。" },
		},
		{
			name: { ja: "のうこうリキッド" },
			damage: 80,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれどくとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562968,
				tcgplayer: 602910,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562968,
				tcgplayer: 602910,
			},
		},
	],
	rarity: "Common",
	dexId: [110],
}

export default card
