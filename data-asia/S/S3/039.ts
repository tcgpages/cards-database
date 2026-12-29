import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ゴチルゼル" },
	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 140,
	types: ["Psychic"],

	description: { ja: "星の 動きから 未来を 見る。 すさまじい サイコパワーを もつが 争いは 好まない 気質。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴチミル" },

	attacks: [
		{
			name: { ja: "サイコトリップ" },
			damage: 40,
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ねじまげる" },
			damage: 90,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで2枚選び、そのカードのオモテを見てから、相手の山札にもどして切る。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568744 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [576],
}

export default card
