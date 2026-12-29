import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "ゲンシグラードンEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 240,
	types: ["Fighting"],
	stage: "MEGA",
	evolveFrom: { ja: "グラードンEX" },
	suffix: "EX",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Ω（オメガ）バリア" },
			effect: { ja: "このポケモンは、相手が使うトレーナーズの効果を受けない。（ポケモンのどうぐ・スタジアムはのぞく。）" },
		},
	],

	attacks: [
		{
			name: { ja: "ガイアボルケーノ" },
			damage: "100+",
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "場にスタジアムが出ているなら、100ダメージを追加。その後、そのスタジアムをトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792443,
				tcgplayer: 606428,
			},
		},
	],
	rarity: "None",
	dexId: [383],
}

export default card
