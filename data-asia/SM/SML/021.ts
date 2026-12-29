import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "少しの 刺激に 反応して 爆発する。 バクダンボールという あだ名で 怖がられている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },

	attacks: [
		{
			name: { ja: "ピッカリだま" },
			damage: 30,
			cost: ["Lightning"],
		},
		{
			name: { ja: "エレキボンバー" },
			damage: "60+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564715,
				tcgplayer: 596501,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [101],
}

export default card
