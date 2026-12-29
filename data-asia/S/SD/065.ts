import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ギモー" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "土下座して 謝る 振りをして 槍のように 尖った 後ろ髪で 突き刺してくる 戦法を 使う。" },
	stage: "Stage1",
	evolveFrom: { ja: "ベロバー" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Darkness"],
		},
		{
			name: { ja: "どげざつき" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果を計算しない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482019,
				tcgplayer: 594972,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [860],
}

export default card
