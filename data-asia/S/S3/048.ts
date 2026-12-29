import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "カバルドン" },
	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "体の 穴には たまに 石が 詰まる。 石を 取ってくれるので イシズマイを 大切に 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒポポタス" },

	attacks: [
		{
			name: { ja: "トリプルスマッシュ" },
			damage: "80×",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×80ダメージ。" },
		},
		{
			name: { ja: "ランドクラッシュ" },
			damage: 150,
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568754 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [450],
}

export default card
