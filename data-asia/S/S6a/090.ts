import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "グレイシアVMAX" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 310,
	types: ["Water"],
	stage: "VMAX",
	evolveFrom: { ja: "グレイシアV" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "クリスタルヴェール" },
			effect: { ja: "このポケモンは、相手の「ポケモンVMAX」（「グレイシアVMAX」をのぞく）からワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ダイツララ" },
			damage: 150,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570552 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
	dexId: [471],
}

export default card
